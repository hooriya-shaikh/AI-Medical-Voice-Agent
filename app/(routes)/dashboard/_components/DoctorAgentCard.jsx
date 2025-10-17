import React from 'react';
import PropTypes from 'prop-types';
import { Button } from '@/components/ui/button';
import { IconArrowAutofitContent, IconArrowAutofitRight, IconArrowAutofitRightFilled } from '@tabler/icons-react';

function DoctorAgentCard({ doctorAgent }) {
  return (
    <div className=''>
      <img src={doctorAgent.image} alt={doctorAgent.specialist} 
      width={200}
      height={300}
      className='w-full h-[250px] obj-cover rounded-xl'/>

        <h2 className='font-bold mt-1'>{doctorAgent.specialist}</h2>
        <p className='line-clamp-2 text-sm text-gray-500'>{doctorAgent.description}</p>
        <Button className='w-full mt-2'>Start Consultation <IconArrowAutofitRightFilled /> </Button>
    </div>
  );
}

// 👇 PropTypes for developer validation
// DoctorAgentCard.propTypes = {
//   doctorAgent: PropTypes.shape({
//     id: PropTypes.number.isRequired,
//     specialist: PropTypes.string.isRequired,
//     description: PropTypes.string.isRequired,
//     image: PropTypes.string.isRequired,
//     agentPrompt: PropTypes.string.isRequired,
//   }).isRequired,
// };

export default DoctorAgentCard;
