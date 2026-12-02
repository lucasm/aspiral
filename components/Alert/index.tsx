import { JSX } from 'react'

import { CircleExclamationPoint } from 'lucide-react'
import Styles from './Alert.module.css'

type Props = {
  children: JSX.Element | string
}

export default function Alert(props: Readonly<Props>) {
  return (
    <div className={Styles.container}>
      <CircleExclamationPoint />
      {props.children}
    </div>
  )
}
