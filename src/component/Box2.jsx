import {useState} from "react"

export default function Box2({ title }) {

    const[value, setValue] = useState(0)

    return (
        <div style={{ border: '1px solid red', display: 'flex', flexDirection:'column', width: 'fit-content', padding: '4px' }}>

            <p>{title} :: {value}</p>

            <div>
                <button onClick={() => setValue(prev => prev - 1)}> - </button>
                <button onClick={() => setValue(prev => prev + 1)}> +</button>
            </div>

        </div>
    )
}
