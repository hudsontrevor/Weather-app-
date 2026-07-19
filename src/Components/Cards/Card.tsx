import clsx from 'clsx'
import { type ReactNode } from 'react'

type Props = {
    children: ReactNode,
    title?: String
    childrenClassName?: String
    className?: String
}

const Card = ({ className, children, title, childrenClassName }: Props) => {
    return (
        <div
            className={clsx('p-4 rounded-xl  flex flex-col gap-4 shadow-xl bg-gradient-to-br from-card to-card/60 m-1  ', className)}>
            {title ? <h1 className='text-2xl font-semibold  '>{title}</h1> : null}
            <div className={clsx(
                childrenClassName,
                "animate-[fade-in_1s_ease-out]")}
            >{children}</div>
        </div>
    )
}

export default Card