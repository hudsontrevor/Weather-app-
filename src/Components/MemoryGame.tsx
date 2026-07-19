import { AdIcon, TvIcon } from "lucide-react"
import { useState } from "react"


const MemoryGame = () => {
    let [res, setRes] = useState(false)

    let icons = [
        <AdIcon></AdIcon>,
        <TvIcon></TvIcon>,
        "Grugs ",
        "Grugs ",
        "Grugs ",
        "Grugs ",
        "Grugs ",
        "Grugs ",
        "Grugs ",
        "Grugs ",
        "Grugs ",
        "Grugs ",
        "Grugs ",
        "Grugs ",
        "Grugs ",
        "Grugs ",
        "Grugs ",
        "Grugs ",
    ]
    return (
        <>
            <div className="headerM  ">
                <Header
                    score={30}
                    moves={30}
                    totalMoves={30}
                    onRestart={(v) => {
                        setRes(v)
                        console.log(v)
                    }}
                ></Header>
            </div>

            <div className="gameSection">
                {icons.map(t => (<p>{t}</p>))}
            </div>


        </>

    )
}

export default MemoryGame


type Props = {
    text?: String
    score: number
    moves: number
    totalMoves: number
    onRestart: (value: boolean | true) => void | true
}

const Header = ({
    text = "🕹 Play Memory Game "
    , score, moves, totalMoves, onRestart
}: Props) => {
    return (<>
        {text} <br />
        <div className="row ">
            Score : {score} &nbsp;&nbsp; TotalMoves : {totalMoves} &nbsp;&nbsp; Moves made ;  {moves}
        </div>

        <button
            className="  button "
            onClick={() => { onRestart(true) }}
        >Restart </button>

    </>
    )
}
