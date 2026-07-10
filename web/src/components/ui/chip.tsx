const colorStyles: Record<string, { bgChecked: string; hover: string }> = {
    green: {
        bgChecked: 'bg-green-900 border-green-500', // Falls du das border-primary ersetzen willst
        hover: 'hover:bg-green-100/10', // Tipp: Bei dunklem BG (bg-green-900) ist 100er-Weiß oft zu knallig, Deckkraft hilft!
    },
    blue: {
        bgChecked: 'bg-blue-900 border-blue-500',
        hover: 'hover:bg-blue-100/10',
    },
    red: {
        bgChecked: 'bg-red-900 border-red-500',
        hover: 'hover:bg-red-100/10',
    },
}

export default function Chip({
    children,
    icon,
    checked,
    color = 'green',
    onClick,
    disabled,
    ...props
}: {
    children: React.ReactNode
    icon?: React.ReactNode
    checked?: boolean
    color?: string
    onClick?: () => void
    disabled?: boolean
}) {
    const activeColor = colorStyles[color] || colorStyles.green

    return (
        <div
            onClick={onClick}
            {...props}
            className={`w-min rounded-full  px-6 py-1.5 text-sm transition ${activeColor.hover} ${
                checked ? `border-primary ${activeColor.bgChecked}` : 'bg-gray-800'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
            <div className='flex items-center gap-3'>
                {checked && icon && <span>{icon}</span>}
                <p className='whitespace-nowrap'>{children}</p>
            </div>
        </div>
    )
}
