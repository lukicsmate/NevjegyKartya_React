export default function Készségek(){
    const cimkék = ["készség1","készség2","készség3","készség4","készség5"]
    return(
    <>
        <h3>Készségeim 5</h3>
        <div style={{borderRadius: '5%',backgroundColor:'lightgrey'}}>
            <ul style={{display: 'flex', gap: 8, flexWrap: 'wrap'}}>
                {cimkék.map((cims,index)=>{
                    return <li key={index} style={{ width: 80, height: 80, borderRadius: '5%', display: 'grid', placeItems: 'center',listStyle: 'none' }}>{cims}</li>
                })}
            </ul>
        </div>
    </>
    )

}
