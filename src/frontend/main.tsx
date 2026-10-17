import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { TaskList } from './TaskList';
function Preview() {
 const [mode,setMode]=useState('normal');
 const items=mode==='empty'?[]:[{id:'1',title:'Review report',completed:false},{id:'2',title:'Review invoice',completed:true},{id:'3',title:'Call team',completed:false}];
 return <main><h1>Assessment preview</h1><p>Use the controls to check the component. Data fetching is outside this task.</p><label>Preview state <select value={mode} onChange={e=>setMode(e.target.value)}><option value="normal">Normal</option><option value="loading">Loading</option><option value="error">Error</option><option value="empty">Empty</option></select></label><hr/><TaskList items={items} loading={mode==='loading'} error={mode==='error'?'Example error':null}/></main>;
}
const root=document.getElementById('root');
if(root) createRoot(root).render(<Preview/>);
