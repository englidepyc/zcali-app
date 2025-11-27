import type { ReactNode } from 'react'

type NomeGeorgianoProps = {
  children?: ReactNode
}

function NomeGeorgiano({ children }: NomeGeorgianoProps) {
  return <>{children}</>;
}

export default NomeGeorgiano
