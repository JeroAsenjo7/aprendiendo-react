import { useState } from 'react' // importo el hook useState desde la librería de React

export function TwitterFollowCard({ children, userName, initialIsFollowing }) {
    const [isFollowing, setIsFollowing] = useState(initialIsFollowing) // creo un estado local para el componente, que se inicializa con el valor de la prop initialIsFollowing

    const text = isFollowing ? 'Siguiendo' : 'Seguir' // si isFollowing es true, el texto del botón será "Siguiendo", de lo contrario, será "Seguir"
    const buttonClassName = isFollowing ? 'tw-followCard-button is-following' : 'tw-followCard-button' // si isFollowing es true, el botón tendrá la clase "is-following", de lo contrario, no la tendrá
    
    const handleClick = () => {
        setIsFollowing(!isFollowing) // al hacer click en el botón, se invierte el valor del estado isFollowingState
    }

    return (
        <article className='tw-followCard'>
            <header className='tw-followCard-header'>
                <img
                    className='tw-followCard-avatar'
                    src={"https://unavatar.io/" + userName}
                    alt="avatar de Messi" />
                <div className='tw-followCard-info'>
                    <div className='tw-followCard-infoUserName'>
                        <strong>{children}</strong>
                        <span className='tw-followCard-infoUserName'>@{userName}</span>
                    </div>
                </div>
            </header>

            <aside>
                <button className={buttonClassName} onClick = {handleClick}>
                    <span className='tw-followCard-text'>{text}</span>
                    <span className='tw-followCard-stopFollow'>Dejar de seguir</span>
                </button>
            </aside>
        </article>
    )
}