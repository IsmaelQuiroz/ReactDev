

export default function GenericList<T>(props : GenericListProps<T>){
    if(!props.list){ //if the list is not already
        return props.loadingUI ? props.loadingUI : 'loading...'
    }else if(props.list.length === 0){
        return props.emptyListUI ? props.emptyListUI : "There are no elements to display"
    } else{
        return props.children;
    }
}

interface GenericListProps<T>{
    list : T[] | undefined; //the list of elements received
    children: React.ReactNode;
    loadingUI? : React.ReactNode; //for use when the list is not already yet
    emptyListUI? : React.ReactNode; //when the list is already but there is no elementes in it
}