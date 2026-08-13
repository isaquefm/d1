interface textoProps{
    tag:string,
    tittle:string,
    discription:string,
    botao:string
}

export default function Texto({tag,tittle,discription, botao}:textoProps){

    return(
        <article className="content-card">
            <div className="content-card__body">
                <span className="content-card__tag">{tag}</span>
                <h3 className="content-card__title">{tittle}</h3>
                <p className="content-card__description">{discription}</p>
                <a href="#" className="content-card__action">{botao}</a>
            </div>
        </article>
    )
}