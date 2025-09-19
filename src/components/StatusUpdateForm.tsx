'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Delivery } from '@/types';

interface Props {
  delivery: Delivery;
  onUpdate: (id: string, status: 'In Transit' | 'Completed', location?: { lat: number; lng: number }) => void;
}

export function StatusUpdateForm({ delivery, onUpdate }: Props) {
  const [status, setStatus] = useState<'In Transit' | 'Completed'>('In Transit');
  const [location, setLocation] = useState<{ lat: number; lng: number } | undefined>();

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const newLocation = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          setLocation(newLocation);
        },
        (error) => console.error('Geolocation error:', error)
      );
    }
  };

  const handleSubmit = () => {
    onUpdate(String(delivery.id), status, location);
  };

  return (
    <div className="space-y-4 max-w-md p-4 border rounded-lg bg-white">
      <select 
        value={status} 
        onChange={(e) => setStatus(e.target.value as 'In Transit' | 'Completed')}
        className="w-full p-2 border rounded"
      >
        <option value="In Transit">Start In Transit</option>
        <option value="Completed">Mark Completed</option>
      </select>
      <Button type="button" onClick={getCurrentLocation} variant="outline">
        Get Current Location
      </Button>
      {location && <p className="text-sm">Location: Lat {location.lat.toFixed(4)}, Lng {location.lng.toFixed(4)}</p>}
      <Button type="button" onClick={handleSubmit}>
        Update Status
      </Button>
    </div>
  );
}