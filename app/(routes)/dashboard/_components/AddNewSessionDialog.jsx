"use client";

import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from '@/components/ui/textarea';
import { ArrowRight } from 'lucide-react';
import axios from 'axios';
import DoctorAgentCard, { doctorAgent } from './DoctorAgentCard';
import SuggestedDoctorCard from './SuggestedDoctorCard';

function AddNewSessionDialog() {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [suggestDoctors, setSuggestedDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const router = useRouter();

  const OnClickNext = async () => {
    setLoading(true);
    const result = await axios.post('/api/suggest-doctors', {
      notes: note,
    });

    console.log(result.data);
    setSuggestedDoctors(result.data);
    setLoading(false);
  };

  const onStartConsultation = async () => {
    setLoading(true);
    const result = await axios.post('/api/session-chat', {
      notes: note,
      selectedDoctor,
    });

    console.log(result.data);
    if (result.data?.sessionId) {
      router.push('/dashboard/medical-agent/' + result.data.sessionId);
    }

    setLoading(false);
  };

  return (
    <Dialog>
      <DialogTrigger>
        <Button className="mt-3">+ Start a Consultation</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Basic Details</DialogTitle>
          <DialogDescription asChild>
            <div>
              <h2>Add Symptoms or Any Other Details</h2>
              <Textarea
                placeholder="Add Detail here..."
                className="h-[200px] mt-1"
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
          </DialogDescription>
        </DialogHeader>

        {/* Suggested Doctors Rendering */}
        {suggestDoctors.length > 0 && (
          <div className="grid grid-cols-2 gap-2 my-4">
            {suggestDoctors.map((doc, index) => (
              <SuggestedDoctorCard
                key={index}
                doctorAgent={doc}
                selectedDoctor={selectedDoctor}
                setSelectedDoctor={setSelectedDoctor}
              />
            ))}
          </div>
        )}

        <DialogFooter>
          <DialogClose>
            <Button variant={'outline'}>Cancel</Button>
          </DialogClose>

          {suggestDoctors.length === 0 ? (
            <Button disabled={!note} onClick={OnClickNext}>
              Next <ArrowRight />
            </Button>
          ) : (
            <Button
              disabled={!selectedDoctor}
              onClick={onStartConsultation}
            >
              Start Consultation <ArrowRight />
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default AddNewSessionDialog;
