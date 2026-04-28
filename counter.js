 
 import {createStore} from 'redux'

 const initialState={
    value:0
 }
   

 const ADD='ADDER'
 const MULTIPLY='MULTIPLIER'
 const SUBTRACT='SUBTRACTOR'
 const DIVIDE='DIVIDE'

 function adder(input)
 {
    return{
        type:ADD,
        payload:input
    }
 }
  function subtractor(input)
 {
    return{
        type:SUBTRACT,
        payload:input
    }
 }
  function multiplier(input)
 {
    return{
        type:MULTIPLY,
        payload:input
    }
 }
  function divider(input)
 {
    return{
        type:DIVIDE,
        payload:input
    }
 }

 function reducer(state=initialState,action){
    switch(action.type){
        case ADD:
            return{
            value:state.value+action.payload

            }
            case SUBTRACT:
            return{
            value:state.value-action.payload

            }
            case MULTIPLY:
            return{
            value:state.value!==0?state.value*action.payload:state.value

            }
            case DIVIDE:
            
  return {
    value: action.payload === 0
      ? state.value
      : state.value / action.payload
  };

            
            default:
                return state

    }
 }

 const store=createStore(reducer)

 const unsubscribe=store.subscribe(()=>{console.log("the calculation",store.getState())})
 store.dispatch(adder(20))
 store.dispatch(subtractor(7))
 store.dispatch(multiplier(5))
 store.dispatch(divider(6))
 unsubscribe()
   

 