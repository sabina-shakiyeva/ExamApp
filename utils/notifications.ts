import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async (): Promise<Notifications.NotificationBehavior> => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function scheduleNotification(noteTitle: string, datetime: Date) {
  const trigger = {
    type: 'calendar', 
    year: datetime.getFullYear(),
    month: datetime.getMonth() + 1, 
    day: datetime.getDate(),
    hour: datetime.getHours(),
    minute: datetime.getMinutes(),
    second: datetime.getSeconds(),
    repeats: false as const,       
  }as Notifications.CalendarTriggerInput;

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Qeyd xatırlatması',
      body: `${noteTitle} vaxtınız gəldi!`,
    },
    trigger,
  });
}
