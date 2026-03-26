import React from 'react'

const ToolTip = ({ text, children, position }) => {
    return (
        <div className='relative group'>
            {children}
            <span className='absolute top-full mt-2 -translate-x-1/2 opacity-0 hidden group-hover:opacity-100 group-hover:block whitespace-nowrap  bg-black rounded 
            transition duration-300 text-xs px-2 py-1 '>
                {text}
            </span>
        </div>
    )
}

export default ToolTip
