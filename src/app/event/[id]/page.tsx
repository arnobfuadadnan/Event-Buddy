import EventBooking from "./EventDetails";

type EventDetailsPageProps = {
  params: { id: string };
};

export default function EventDetails({params}:EventDetailsPageProps) {
  return (

    <EventBooking id={params.id}/>
  );
}
