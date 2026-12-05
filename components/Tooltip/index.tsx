import * as TooltipPrimitive from '@radix-ui/react-tooltip'
import type { ReactElement } from 'react'

import styles from './Tooltip.module.css'

interface TooltipProps {
  text: string
  children: ReactElement
  disable?: boolean
  suppress?: boolean
}

const Tooltip = ({
  text,
  children,
  disable = false,
  suppress = false,
}: TooltipProps) => {
  if (disable) {
    return children
  }

  return (
    <TooltipPrimitive.Provider delayDuration={300}>
      <TooltipPrimitive.Root>
        <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
        {!suppress && (
          <TooltipPrimitive.Portal>
            <TooltipPrimitive.Content
              className={styles.tooltip}
              side="bottom"
              sideOffset={8}>
              {text}
            </TooltipPrimitive.Content>
          </TooltipPrimitive.Portal>
        )}
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  )
}

export default Tooltip
