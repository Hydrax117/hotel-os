'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useOnboarding } from '@/app/onboarding/context/OnboardingContext';
import { StepShell } from '@/app/onboarding/components/StepShell';
import { RoomCard } from '@/app/onboarding/components/RoomCard';

function isSpaceValid(room: { name: string; pricePerNight: number; totalRooms: number }) {
  return room.name.trim().length > 0 && room.pricePerNight > 0 && room.totalRooms > 0;
}

export default function Step6Page() {
  const router = useRouter();
  const { rooms, addRoom, updateRoom, removeRoom, setStep } = useOnboarding();
  const [attempted, setAttempted] = useState(false);

  // Spaces are optional — owner can configure them in the dashboard after approval.
  const allSpacesValid = rooms.length === 0 || rooms.every(isSpaceValid);

  const handleBack = () => {
    setStep(5);
    router.push('/onboarding/steps/step-5');
  };

  const handleNext = () => {
    if (!allSpacesValid) {
      setAttempted(true);
      return;
    }
    setStep(7);
    router.push('/onboarding/steps/step-7');
  };

  return (
    <StepShell
      title="Spaces & Room Types"
      description="Optionally tell us about the spaces at your property. You can skip this and configure rooms in detail from your dashboard after approval."
      step={6}
      totalSteps={7}
      onBack={handleBack}
      onNext={handleNext}
      isNextDisabled={!allSpacesValid}
    >
      <div className="flex flex-col gap-4">
        {rooms.length === 0 && (
          <div className="rounded-xl border border-dashed border-[var(--ob-border)] bg-[var(--ob-muted)] px-6 py-10 text-center">
            <p className="text-sm text-[var(--ob-secondary)]">No spaces added yet.</p>
            <p className="mt-1 text-xs text-[var(--ob-secondary)]">
              Click below to add a space, or proceed to the next step — you can set everything up in your dashboard after approval.
            </p>
          </div>
        )}

        {attempted && rooms.some(r => !isSpaceValid(r)) && (
          <p className="text-xs text-red-500">Please fill in all required fields for each space.</p>
        )}

        {rooms.map((room, index) => (
          <RoomCard
            key={room.id}
            room={room}
            index={index}
            onUpdate={data => updateRoom(room.id, data)}
            onRemove={() => removeRoom(room.id)}
            showErrors={attempted}
          />
        ))}

        <button
          type="button"
          onClick={addRoom}
          className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[var(--ob-accent)]/40 py-4 text-sm font-medium text-[var(--ob-accent)] transition-colors hover:border-[var(--ob-accent)] hover:bg-[var(--ob-accent)]/5"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add space
        </button>
      </div>
    </StepShell>
  );
}