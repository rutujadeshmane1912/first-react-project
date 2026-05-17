import React from 'react'

const NameTags = (props) => {
    return (
        <div className='border-[1px] border-gray-300'>
            <h1 className='text-[24px] font-[500] line'>{props.title}</h1>
            <div className='nameTag flex'>
                <aside className=''>
                    <img src={props.image} alt="" className='w-[45px] h-[45px] rounded-[8px] opacity-100' />
                </aside>
                <aside className=''>
                    <h2 className='text-[16px] font-[500]'>{props.name}</h2>
                    <p className='text-[16px] font-[400] leading-[150%] opacity-[50%]'>{props.description}</p>
                </aside>
            </div>
        </div>
    )
}

export default NameTags