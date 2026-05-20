import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { DetailsForm } from '@/components/details-form'
import { GrandTotalDisplay } from '@/components/grand-total-display'
import {
  AlbumSection,
  createAlbumSelection,
} from '@/components/album-section'

export function PreviewModal({
  open,
  onOpenChange,
  events,
  services,
}) {
  const [step, setStep] = useState('album')
  const [customerDetails, setCustomerDetails] = useState(null)
  const [albumSelection, setAlbumSelection] = useState(createAlbumSelection)

  const handleDetailsSubmit = (details) => {
    setCustomerDetails(details)
    setStep('total')
  }

  const handleConfirm = () => {
    onOpenChange(false)
    setStep('album')
    setCustomerDetails(null)
    setAlbumSelection(createAlbumSelection())
  }

  const handleBack = () => {
    setStep('details')
  }

  const handleDetailsBack = () => {
    setStep('album')
    setCustomerDetails(null)
  }

  const handleCloseModal = (newOpen) => {
    if (!newOpen) {
      setStep('album')
      setCustomerDetails(null)
      setAlbumSelection(createAlbumSelection())
    }
    onOpenChange(newOpen)
  }

  return (
    <Dialog open={open} onOpenChange={handleCloseModal}>
      <DialogContent className="package-builder-theme w-[calc(100vw-2rem)] sm:max-w-lg max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">
            {step === 'album' && 'Album Add-ons'}
            {step === 'details' && 'Contact Information'}
            {step === 'total' && 'Order Summary'}
          </DialogTitle>
          <DialogDescription>
            {step === 'album' && 'Choose album, editing, and delivery options'}
            {step === 'details' && 'Please provide your contact details'}
            {step === 'total' && 'Review your final order and pricing'}
          </DialogDescription>
        </DialogHeader>

        {step === 'album' && (
          <AlbumSection
            albumSelection={albumSelection}
            onChange={setAlbumSelection}
            onBack={() => handleCloseModal(false)}
            onContinue={() => setStep('details')}
          />
        )}

        {step === 'details' && (
          <DetailsForm
            onSubmit={handleDetailsSubmit}
            onBack={handleDetailsBack}
          />
        )}

        {step === 'total' && customerDetails && (
          <GrandTotalDisplay
            events={events}
            services={services}
            albumSelection={albumSelection}
            customerDetails={customerDetails}
            onConfirm={handleConfirm}
            onBack={handleBack}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}
