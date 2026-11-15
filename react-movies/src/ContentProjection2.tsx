
export default function ContentProjection2(props : ContentProjection2props){
    return(
        <>
            {props.superiorPart}
            <hr/>
            {props.middlePart}
            <hr/>
            {props.inferiorPart}
        </>
    )
}

interface ContentProjection2props {
    superiorPart : React.ReactNode;
    middlePart : React.ReactNode;
    inferiorPart: React.ReactNode;
}