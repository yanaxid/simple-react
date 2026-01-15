export default function Box({ value, setValue, title }) {
    return (
        <div style={{ border: '1px solid pink', display: 'flex', flexDirection:'column', width: 'fit-content', padding: '4px' }}>

            <p>{title} :: {value}</p>

            <div>
                <button onClick={() => setValue(prev => prev - 1)}> - </button>
                <button onClick={() => setValue(prev => prev + 1)}> + </button>
            </div>

        </div>
    )
}
