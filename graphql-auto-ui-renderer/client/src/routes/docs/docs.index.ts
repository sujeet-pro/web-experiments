import React from 'react'

const Visualizer = React.lazy(() =>
  import('../../modules/introspection/docs/docs.component'),
)

export default Visualizer
