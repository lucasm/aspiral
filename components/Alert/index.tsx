import { TriangleExclamationPoint } from 'lucide-react'
import { JSX } from 'react'

import Styles from './Alert.module.css'

type Props = {
  children: JSX.Element | string
}

export default function Alert(props: Readonly<Props>) {
  return (
    <div className={Styles.container}>
      <TriangleExclamationPoint />
      {props.children}
    </div>
  )
}
