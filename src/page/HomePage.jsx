import Box from "../component/Box.jsx"
import { useState } from "react"
import Box2 from "../component/Box2.jsx"

export default function HomePage() {
    const [value, setValue] = useState(0)

    return (
        <div style={{ display: 'flex', gap: '16px' }}>

            <h2>HOME</h2>

            <Box
                value={value}
                setValue={setValue}
                title="box 1 inherit payment"

            />

            <Box
                value={value}
                setValue={setValue}
                title="box 2 inherit payment"
            />

            <Box2 title="individual 1"/>

            <Box2 title="individual 2"/>



        </div>
    )
}
