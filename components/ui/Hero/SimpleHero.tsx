import React from 'react'

interface Props {
    name: string | ""
    description: string
}
const SimpleHero = ({ name, description }: Props) => {
    return (
        <div className="overflow-hidden bg-[url('/assets/bg-hero.png')] bg-left bg-no-repeat ">
            <div className="max-w-7xl mx-auto px-4 xl:px-0 pt-24 lg:pt-24 pb-16">
                <h1 className="font-semibold text-foreground text-4xl md:text-6xl leading-tight">
                    <span className="text-lime-700 capitalize">{name}</span>
                </h1>
                <div className="mt-6 max-w-7xl">
                    <p className="text-muted-foreground-1 text-base md:text-lg leading-relaxed">
                        {description}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default SimpleHero