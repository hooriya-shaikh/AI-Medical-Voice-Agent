// "use client";
// import axios from "axios";
// import { useParams } from "next/navigation";
// import React, { useEffect, useState } from "react";
// import { Circle, PhoneCall } from "lucide-react";
// import Image from "next/image";
// import { Button } from "@/components/ui/button";
// import Vapi from '@vapi-ai/web';

// function MedicalVoiceAgent() {
//   const { sessionId } = useParams();
//   const [sessionDetail, setSessionDetail] = useState(null);
//   const [callStarted,setCallStarted]=useState(false);
//   const vapi = new Vapi(process.env.NEXT_PUBLIC_VAPI_AP);
  

//   useEffect(() => {
//     if (sessionId) {
//       GetSessionDetails();
//     }
//   }, [sessionId]);

//   const GetSessionDetails = async () => {
//     try {
//       const res = await axios.get(`/api/session-chat?sessionId=${sessionId}`);
//       console.log("Session detail:", res.data);

//       // fallback: if selectedDoctor is missing, use default
//       const fixedData = {
//         ...res.data,
//         image: res.data.image || "/doctor1.png", // use default image if missing
//         selectedDoctor: res.data.selectedDoctor || "AI Medical Specialist",
//       };

//       setSessionDetail(fixedData);
//     } catch (error) {
//       console.error("Failed to fetch session detail", error);

//       // Temporary fallback in case API fails
//       setSessionDetail({
//         image: "/doctor1.png",
//         selectedDoctor: "General Physician",
//         notes: "User Msg",
//       });
//     }
//   };


//   const StartCall=()=>
//     vapi.start(process.env.NEXT_PUBLIC_VAPI_VOICE_ASSISTANT_ID);
//     vapi.on('call-start', () => {console.log('Call started')
//         setCallStarted(true);
//     });
//     vapi.on('call-end', () =>  {
//         setCallStarted(false);
//         console.log('Call ended')
//     });
//     vapi.on('message', (message) => {
//       if (message.type === 'transcript') {
//         console.log(`${message.role}: ${message.transcript}`);
//   }
// });



// return (
//   <div className="p-5 border rounded-3xl bg-secondry">
//     <div className="flex justify-between items-center">
//       <h2 className="p-1 px-2 border rounded-md flex gap-2 items-center">
//         <Circle className={`h-4 w-4 rounded-full ${callStarted?'bg-green-500':'bg-red-500'}`} />{callStarted?'Connected...':'Not Connected'} 
//       </h2>
//       <h2 className="font-bold text-xl text-gray-400">00:00</h2>
//     </div>

//     {sessionDetail && (
//       <div className="mt-6 text-center">
//         <Image
//           src={sessionDetail.image}
//           alt={sessionDetail.selectedDoctor}
//           width={100}
//           height={100}
//           className="h-[100px] w-[100px] object-cover rounded-full mx-auto"
//         />
//         <h2 className="mt-2 text-lg font-semibold">
//           {sessionDetail.selectedDoctor}
//         </h2>
//         <p className="text-sm text-gray-400">AI Medical Voice Agent</p>

//         <div className="mt-10">
//           <h2 className="text-gray-400 text-sm">Assistant Msg:</h2>
//           <h2 className="text-lg">{sessionDetail.notes || "No message yet."}</h2>
//         </div>

//         {!callStarted ? (
//           <Button className="mt-20" onClick={StartCall}>
//             <PhoneCall /> Start Call
//           </Button>
//         ) : (
//           <Button variant="destructive" className="mt-20" onClick={StopCall}>
//             <PhoneOff /> Disconnect
//           </Button>
//         )}
//       </div>
//     )}
//   </div>
// );

  
    
  
// }

// export default MedicalVoiceAgent;


"use client";
import axios from "axios";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Circle, PhoneCall, PhoneOff } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Vapi from '@vapi-ai/web';

function MedicalVoiceAgent() {
  const { sessionId } = useParams();
  const [sessionDetail, setSessionDetail] = useState(null);
  const [callStarted, setCallStarted] = useState(false);

  // Create Vapi instance once
  const [vapi] = useState(() => new Vapi(process.env.NEXT_PUBLIC_VAPI_AP));

  useEffect(() => {
    if (sessionId) {
      GetSessionDetails();
    }
  }, [sessionId]);

  useEffect(() => {
    // Register event listeners once when component mounts
    vapi.on('call-start', () => {
      console.log('Call started');
      setCallStarted(true);
    });

    vapi.on('call-end', () => {
      console.log('Call ended');
      setCallStarted(false);
    });

    vapi.on('message', (message) => {
      if (message.type === 'transcript') {
        console.log(`${message.role}: ${message.transcript}`);
      }
    });

    // Cleanup listeners on unmount
    return () => {
      vapi.off('call-start');
      vapi.off('call-end');
      vapi.off('message');
    };
  }, [vapi]);

  const GetSessionDetails = async () => {
    try {
      const res = await axios.get(`/api/session-chat?sessionId=${sessionId}`);
      console.log("Session detail:", res.data);

      const fixedData = {
        ...res.data,
        image: res.data.image || "/doctor1.png",
        selectedDoctor: res.data.selectedDoctor || "AI Medical Specialist",
      };

      setSessionDetail(fixedData);
    } catch (error) {
      console.error("Failed to fetch session detail", error);
      setSessionDetail({
        image: "/doctor1.png",
        selectedDoctor: "General Physician",
        notes: "User Msg",
      });
    }
  };

  const StartCall = () => {
    try {
      vapi.start(process.env.NEXT_PUBLIC_VAPI_VOICE_ASSISTANT_ID);
    } catch (error) {
      console.error('Error starting Vapi:', error);
    }
  };

  const StopCall = () => {
    try {
      vapi.stop();
      setCallStarted(false);
    } catch (error) {
      console.error('Error stopping Vapi:', error);
    }
  };

  return (
    <div className="p-5 border rounded-3xl bg-secondry">
      <div className="flex justify-between items-center">
        <h2 className="p-1 px-2 border rounded-md flex gap-2 items-center">
          <Circle className={`h-4 w-4 rounded-full ${callStarted ? 'bg-green-500' : 'bg-red-500'}`} />
          {callStarted ? 'Connected...' : 'Not Connected'}
        </h2>
        <h2 className="font-bold text-xl text-gray-400">00:00</h2>
      </div>

      {sessionDetail && (
        <div className="mt-6 text-center">
          <Image
            src={sessionDetail.image}
            alt={sessionDetail.selectedDoctor}
            width={100}
            height={100}
            className="h-[100px] w-[100px] object-cover rounded-full mx-auto"
          />
          <h2 className="mt-2 text-lg font-semibold">{sessionDetail.selectedDoctor}</h2>
          <p className="text-sm text-gray-400">AI Medical Voice Agent</p>

          <div className="mt-10">
            <h2 className="text-gray-400 text-sm">Assistant Msg:</h2>
            <h2 className="text-lg">{sessionDetail.notes || "No message yet."}</h2>
          </div>

          {!callStarted ? (
            <Button className="mt-20" onClick={StartCall}>
              <PhoneCall /> Start Call
            </Button>
          ) : (
            <Button variant="destructive" className="mt-20" onClick={StopCall}>
              <PhoneOff /> Disconnect
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

export default MedicalVoiceAgent;

