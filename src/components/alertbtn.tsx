export default function Toolbar() {
return (
<div className="toolbarning otasi" onClick={()=>{{
    alert('toolbar ichidagi div ishga tushoio')
}}}>
    <div className="Toolbar" onClick={() => {
alert('You clicked on the toolbar!');
    }}>
<button onClick={(e) => {
e.stopPropagation();{
    alert('you clicked on the toolbar!');
}}}
>
        Play Movie
</button>
<button onClick={() =>alert('Uploading!')}>
        Upload Image
</button>
</div>
</div>
  );
}