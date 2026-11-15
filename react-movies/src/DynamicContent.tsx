

export default function DynamicContent(props : DynamicContentProps){
    return (
        <>
            {props.displayContent ? <p>Displaying the secret message</p> : undefined}
        </>
    )
}

interface DynamicContentProps {
    displayContent : Boolean;
}