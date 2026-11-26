export default function Nevjegy(){
    const now = new Date();
    const szuletés = "2008";
    const nevjegyV = {
        "nev" : "Lukics Máté",
        "osztály" : "13.C",
        "kor" : 2026-szuletés,
        "email" : "lukmat789@logiker.hu",
        "bemutatkozás" : "13.C diákja a logiker,Szász Ferenc Iskolában"

    }
    const monogram = nevjegyV.nev.split(' ').map(r => r[0]).join('');
    
    return(
        <div>
            <h1>{nevjegyV.nev}</h1>
            <button style={{ width: 80, height: 80, borderRadius: '50%', display: 'grid', placeItems: 'center',borderColor:'blue',fontSize:'20px' }} >{monogram}</button>
            <p>osztály: {nevjegyV.osztály}</p>
            <p>{nevjegyV.kor} éves</p>
            <a href={"mailto:"+nevjegyV.email}>lukmat789@logiker.hu</a><br />
            <p>{nevjegyV.bemutatkozás}</p>
        </div>
    )
}