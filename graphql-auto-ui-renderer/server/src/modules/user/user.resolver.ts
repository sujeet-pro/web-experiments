import bcrypt from 'bcrypt'
import { Arg, Authorized, Ctx, Mutation, Query, Resolver } from 'type-graphql'
import { User } from './user.entity'
import { redis } from '../../redis'
import { GraphqlContext } from '../../shared/types/graphql-context.type'
import { hashPassword } from '../../utils/hash.utility'
import {
  sendResetPasswordLink,
  sendConfirmEmailLink,
} from '../../utils/send-email-user.utility'
import { UserInput } from './user.input'

@Resolver((of) => User)
export class UserResolver {
  @Authorized()
  @Query((returns) => User, { nullable: true })
  async me(@Ctx() ctx: GraphqlContext): Promise<User | null> {
    if (ctx.req.session!.userId) {
      const user = User.findOne(ctx.req.session.userId)
      return user
    }
    return null
  }

  @Authorized()
  @Mutation(() => Boolean)
  async changePassword(
    @Arg('oldPassword') oldPassword: string,
    @Arg('newPassword') newPassword: string,
    @Ctx() ctx: GraphqlContext,
  ) {
    const user = await User.findOne(ctx.req.session.userId)
    if (!user) return false
    const isOldPasswordCorrect = await bcrypt.compare(
      oldPassword,
      user.password,
    )
    if (isOldPasswordCorrect) {
      await User.update(user.id, { password: await hashPassword(newPassword) })
      return true
    }
    return false
  }

  @Mutation((returns) => User, { nullable: true })
  async signIn(
    @Arg('email') email: string,
    @Arg('password') password: string,
    @Ctx() ctx: GraphqlContext,
  ): Promise<User | null> {
    const user = await User.findOne({ where: { email } })
    if (!user) {
      return null
    }
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      return null
    }

    if (!user.confirmed) return null
    ctx.req.session.userId = user.id

    return user
  }

  @Mutation((returns) => Boolean)
  async logout(@Ctx() ctx: GraphqlContext): Promise<boolean> {
    return new Promise((resolve) => {
      ctx.req.session.destroy((err) => {
        if (err) {
          resolve(false)
        } else {
          resolve(true)
        }
      })
    })
  }

  @Mutation(() => User)
  async signUp(
    @Arg('data') { firstName, lastName, email, password }: UserInput,
  ): Promise<User> {
    const hashedPassword = await hashPassword(password)
    const user = await User.create({
      firstName,
      lastName,
      email,
      roles: ['User'],
      password: hashedPassword,
    }).save()
    await sendConfirmEmailLink(user.id, user.email)
    return user
  }

  @Mutation((returns) => Boolean)
  async sendConfirmEmailLink(@Arg('email') email: string): Promise<Boolean> {
    const user = await User.findOne({ where: { email } })
    if (user && !user.confirmed) {
      await sendConfirmEmailLink(user.id, user.email)
      return true
    }
    return false
  }

  @Mutation((returns) => Boolean, { nullable: true })
  async confirmEmail(@Arg('token') token: string): Promise<Boolean> {
    const userId = await redis.get(token)
    if (!userId) return false
    const updateResult = await User.update(userId, { confirmed: true })
    await redis.del(token)
    return updateResult.affected === 1
  }

  @Mutation((returns) => Boolean)
  async sendResetPasswordLink(@Arg('email') email: string): Promise<Boolean> {
    const user = await User.findOne({ where: { email } })
    if (user && !user.confirmed) {
      await sendResetPasswordLink(user.id, user.email)
      return true
    }
    return false
  }

  @Mutation((returns) => Boolean)
  async resetPassword(
    @Arg('token') token: string,
    @Arg('password') password: string,
  ): Promise<Boolean> {
    const userId = await redis.get(token)
    if (!userId) return false
    const hashedPassword = await bcrypt.hash(password, 10)
    const updateResult = await User.update(userId, {
      confirmed: true,
      password: hashedPassword,
    })
    await redis.del(token)
    return updateResult.affected === 1
  }
}
