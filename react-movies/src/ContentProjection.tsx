
export default function ContentProjection(props: ContentProjectionProps){
    return (
        <>
            <h1>Superior Part</h1>
                {props.children}
            <h3>Inferior Part</h3>
        </>
    )
}

interface ContentProjectionProps {
    children : React.ReactNode;
}