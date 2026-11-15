//export default function DisplayText(props: DisplayTextProps){
export default function DisplayText({message}: DisplayTextProps){ //Destructurign with modern JS
    return (
        <div>
            {/* {props.message} */}
            {message}
        </div>
    )
}

interface DisplayTextProps {
    message : string;
}