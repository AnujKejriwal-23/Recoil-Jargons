
import { RecoilRoot, useRecoilValue, useSetRecoilState } from 'recoil'
import { jobsAtom, messagingAtom, networkAtom, notificationsAtom, totalNotificationSelector } from './atoms'

function App() {
  
  return (
   <RecoilRoot>
      <MainApp />
    </RecoilRoot>
  )
}

function MainApp() {

  const networkCount = useRecoilValue(networkAtom);
  const jobsCount = useRecoilValue(jobsAtom);
  const messagingCount = useRecoilValue(messagingAtom);
  const notificationsCount = useRecoilValue(notificationsAtom);


  return (
    <>
    <button>Home</button>
    <button>My Network {networkCount}</button>
    <button>Job {jobsCount}</button>
    <button>Messaging {messagingCount}</button>
    <button>Notifications {notificationsCount}</button>
    <MyButton />
    <TotalCount />
    </>
  )
}
function MyButton() {
  const setValue = useSetRecoilState(messagingAtom);
  return(
    <button onClick={()=> {
      setValue(c=> c+1)
    }}>Me</button>
  )
}

function TotalCount(){
  const totalCount = useRecoilValue(totalNotificationSelector)
  return(
    <button>Total Count {totalCount}</button>
  )
}

export default App
