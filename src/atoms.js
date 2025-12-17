import {atom, selector} from 'recoil';

export const networkAtom = atom({
  key:"networkAtom",
  default:88
})
export const jobsAtom = atom({
  key:"jobsAtom",
  default:0
})

export const notificationsAtom = atom({
  key:"notificationsAtom",
  default:13
})

export const messagingAtom = atom({
  key:"messagingAtom",
  default:30
})

export const totalNotificationSelector = selector({
  key:"totalNotificationSelector",
  get:({get}) => {
    const networkCount = get(networkAtom);
    const jobCount = get(jobsAtom);
    const messagingCount = get(messagingAtom);
    const notificationsCount = get(notificationsAtom);
    return networkCount + jobCount + messagingCount + notificationsCount;
  }
})