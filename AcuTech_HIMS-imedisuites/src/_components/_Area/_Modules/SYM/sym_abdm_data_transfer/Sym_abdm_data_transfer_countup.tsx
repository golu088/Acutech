'use client'

import React from 'react'
import CountUp from 'react-countup'

interface Props {
    value: number
    duration?: number
}

const Sym_abdm_data_transfer_countup = ({
    value,
    duration = 1.5,
}: Props) => {
    return (
        <CountUp
            end={value}
            duration={duration}
            separator=","
            preserveValue={false}
        />
    )
}

export default React.memo(Sym_abdm_data_transfer_countup)
