export const Button = ({text, onClick, style}) => {
    // const {text, onClick, style} = props;
    function handleSumbit () {
        alert("click me default button");
    }
  return (
    <button style={{padding: '2px', color: style?.color || 'red', borderRadius: style?.borderRadius || '5px'}}
     onClick={onClick || handleSumbit}>{text || "Button"}</button>
  )
}
