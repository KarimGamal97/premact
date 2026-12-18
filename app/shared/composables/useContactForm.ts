import { reactive, ref } from 'vue'
import { postContactEnquiry } from '@shared/services/contact'
import type { ContactChannel, EnquiryType, MarketCode } from '@shared/types/contact'

interface ContactFormFields {
  fullName: string
  email: string
  company: string
  phone: string
  message: string
}

interface ContactFormErrors {
  fullName: string
  email: string
  phone: string
  message: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function useContactForm() {
  const { t } = useI18n()

  const activeChannel = ref<ContactChannel>('whatsapp')
  const enquiryType = ref<EnquiryType>('new_business')
  const selectedMarkets = ref<MarketCode[]>([])
  const isSubmitting = ref(false)
  const submittedReferenceId = ref<string | null>(null)
  const submitError = ref<string | null>(null)

  const form = reactive<ContactFormFields>({
    fullName: '',
    email: '',
    company: '',
    phone: '',
    message: '',
  })

  const errors = reactive<ContactFormErrors>({
    fullName: '',
    email: '',
    phone: '',
    message: '',
  })

  function setChannel(channel: ContactChannel): void {
    activeChannel.value = channel
  }

  function setEnquiryType(type: EnquiryType): void {
    enquiryType.value = type
  }

  function toggleMarket(market: MarketCode): void {
    const existingIndex = selectedMarkets.value.indexOf(market)
    if (existingIndex === -1) {
      selectedMarkets.value.push(market)
    }
    else {
      selectedMarkets.value.splice(existingIndex, 1)
    }
  }

  function clearErrors(): void {
    errors.fullName = ''
    errors.email = ''
    errors.phone = ''
    errors.message = ''
    submitError.value = null
  }

  function validate(): boolean {
    clearErrors()
    let isValid = true

    if (!form.fullName.trim()) {
      errors.fullName = t('contact.validation.fullNameRequired')
      isValid = false
    }

    if (!form.phone.trim()) {
      errors.phone = t('contact.validation.phoneRequired')
      isValid = false
    }

    if (form.email.trim() && !EMAIL_PATTERN.test(form.email.trim())) {
      errors.email = t('contact.validation.emailInvalid')
      isValid = false
    }

    if (!form.message.trim()) {
      errors.message = t('contact.validation.messageRequired')
      isValid = false
    }

    return isValid
  }

  async function submit(): Promise<void> {
    if (!validate() || isSubmitting.value) return

    isSubmitting.value = true
    submitError.value = null

    try {
      const response = await postContactEnquiry({
        channel: activeChannel.value,
        enquiry_type: enquiryType.value,
        full_name: form.fullName.trim(),
        email: form.email.trim() || undefined,
        company: form.company.trim() || undefined,
        phone: form.phone.trim(),
        markets: [...selectedMarkets.value],
        message: form.message.trim(),
      })

      submittedReferenceId.value = response.reference_id
    }
    catch (err: unknown) {
      submitError.value = err instanceof Error ? err.message : 'Unable to submit enquiry.'
    }
    finally {
      isSubmitting.value = false
    }
  }

  function resetForm(): void {
    form.fullName = ''
    form.email = ''
    form.company = ''
    form.phone = ''
    form.message = ''
    selectedMarkets.value = []
    submittedReferenceId.value = null
    clearErrors()
  }

  return {
    activeChannel,
    enquiryType,
    selectedMarkets,
    form,
    errors,
    isSubmitting,
    submittedReferenceId,
    submitError,
    setChannel,
    setEnquiryType,
    toggleMarket,
    submit,
    resetForm,
  }
}
