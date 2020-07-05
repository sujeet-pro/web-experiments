import { v4 } from 'uuid'
import { redis } from '../redis'
import { sendEmailUtility } from './send-email.utility'

export const sendConfirmEmailLink = async (
  userId: string,
  userEmail: string,
): Promise<string> => {
  const token = v4()
  await redis.set(token, userId, 'ex', 60 * 60) // 1 hr
  const link = `http://localhost:3000/confirm/${token}`
  await sendEmailUtility(
    userEmail,
    'Confirm your account.',
    `Open the link in the browser: ${link}`,
    `<a href="${link}">Click here to confirm your email</a> or open the link in browser window: ${link}`,
  )
  return token
}

export const sendResetPasswordLink = async (
  userId: string,
  userEmail: string,
): Promise<string> => {
  const token = v4()
  await redis.set(token, userId, 'ex', 60 * 60) // 1 hr
  const link = `http://localhost:3000/reset-password/${token}`
  await sendEmailUtility(
    userEmail,
    'Confirm your account.',
    `Open the link in the browser: ${link}`,
    `<a href="${link}">Click here to reset your password</a> or open the link in browser window: ${link}`,
  )
  return token
}
