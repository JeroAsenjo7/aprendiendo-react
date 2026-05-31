// Creo los componentes de React como funciones que retornan JSX
import { useState } from 'react' // importo el hook useState desde la librería de React
import './App.css'
import { TwitterFollowCard } from './TwitterFollowCard.jsx'

const users = [
    {
        userName: 'jeroasenjo',
        name: 'Jeronimo Asenjo',
        isFollowing: true
    },
    {
        userName: 'CristianoRonaldo',
        name: 'Cristiano Ronaldo',
        isFollowing: false
    },
    {
        userName: 'LeoMessi',
        name: 'Lionel Messi',
        isFollowing: true
    },
    {
        userName: 'NeymarJr',
        name: 'Neymar Jr',
        isFollowing: false
    }
]

export function App(){
    return (
        <section className='App'>
            {
                users.map(({userName, name, isFollowing}) => (
                    <TwitterFollowCard
                        key={userName}
                        userName={userName}
                        initialIsFollowing={isFollowing}
                    >
                        {name}
                    </TwitterFollowCard>
                ))
            }
        </section>
    )
}