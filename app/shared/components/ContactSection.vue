<script setup lang="ts">
import { useContactForm } from '@shared/composables/useContactForm'
import { CONTACT_CHANNELS, CONTACT_MARKETS, ENQUIRY_TYPES } from '@shared/constants/contact'
import { PhoneIcon, SendIcon, WhatsappIcon } from '@shared/icons'
import { UButton, UChip, UInput, USectionEyebrow } from '@shared/ui'

const {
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
} = useContactForm()

const CHANNEL_ICONS = {
  whatsapp: WhatsappIcon,
  call: PhoneIcon,
  message: SendIcon,
} as const
</script>

<template>
  <section id="contact" class="relative overflow-hidden bg-surface-deep px-5 pb-16 pt-[116px] lg:px-[105px] lg:pb-24 lg:pt-[156px]">
    <div
      class="service-pattern-bg pointer-events-none absolute inset-0"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute -start-[120px] -top-[100px] h-[360px] w-[420px] rounded-full bg-[rgba(251,127,55,0.22)] blur-[70px] lg:-start-[200px] lg:-top-[120px] lg:h-[520px] lg:w-[720px] lg:blur-[90px]"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute end-[-160px] top-[420px] hidden h-[520px] w-[620px] rounded-full bg-[rgba(251,127,55,0.14)] blur-[90px] lg:block"
      aria-hidden="true"
    />

    <div class="relative z-10 mx-auto flex max-w-[1230px] flex-col items-stretch lg:items-center">
      <div class="flex flex-col items-start gap-2.5 text-start lg:items-center lg:gap-5 lg:text-center">
        <USectionEyebrow :label="$t('contact.eyebrow')" marker="none" accent="primary" />

        <h1 class="font-display text-[52px] font-light leading-[58px] text-ink sm:text-7xl lg:text-[80px] lg:leading-[88px]">
          {{ $t('contact.heading') }}
        </h1>

        <p class="max-w-[640px] text-[15px] leading-[23px] text-muted lg:text-lg lg:leading-7">
          {{ $t('contact.subtitle') }}
        </p>
      </div>

      <div class="mt-10 flex w-full flex-col gap-3 lg:mt-12 lg:w-auto lg:flex-row lg:flex-wrap lg:justify-center lg:gap-4">
        <UButton
          v-for="channel in CONTACT_CHANNELS"
          :key="channel.key"
          variant="pill-outline"
          :active="activeChannel === channel.key"
          class="w-full lg:w-auto"
          @click="setChannel(channel.key)"
        >
          <component
            :is="CHANNEL_ICONS[channel.key]"
            class="size-5 shrink-0"
            aria-hidden="true"
          />
          <span>{{ $t(channel.labelKey) }}</span>
        </UButton>
      </div>

      <div class="mt-10 w-full lg:mt-16">
        <div
          v-if="submittedReferenceId"
          class="mx-auto flex max-w-xl flex-col items-center gap-6 border border-border bg-surface-elevated p-8 text-center sm:p-12"
        >
          <h3 class="font-display text-3xl font-normal text-primary">
            {{ $t('contact.success.title') }}
          </h3>
          <p class="text-base leading-6 text-muted">
            {{ $t('contact.success.description') }}
          </p>
          <p class="font-display text-sm tracking-[0.12em] text-ink">
            {{ submittedReferenceId }}
          </p>
          <UButton variant="pill-primary" @click="resetForm">
            {{ $t('contact.success.sendAnother') }}
          </UButton>
        </div>

        <form
          v-else
          class="flex flex-col items-stretch gap-10 lg:items-center lg:gap-12"
          novalidate
          @submit.prevent="submit"
        >
          <div class="grid w-full grid-cols-1 gap-10 lg:grid-cols-[240px_1fr_1.2fr] lg:gap-16">
            <div class="flex flex-col items-start gap-2.5 lg:gap-4">
              <span class="font-display text-[13px] font-medium uppercase tracking-[0.0769em] tracking-label text-white/70 lg:text-sm lg:tracking-[0.0714em]">
                {{ $t('contact.enquiryLabel') }}
              </span>

              <div class="flex flex-wrap items-center gap-5 lg:flex-col lg:items-start lg:gap-4">
                <UButton
                  v-for="typeOption in ENQUIRY_TYPES"
                  :key="typeOption.key"
                  variant="unstyled"
                  class="flex items-center gap-3 font-display text-[22px] font-normal leading-[30px] transition-colors duration-200 lg:text-[28px] lg:leading-9"
                  :class="
                    enquiryType === typeOption.key
                      ? 'text-ink underline underline-offset-8'
                      : 'text-white/70 hover:text-ink'
                  "
                  @click="setEnquiryType(typeOption.key)"
                >
                  <span>{{ $t(typeOption.labelKey) }}</span>
                  <span
                    v-if="enquiryType === typeOption.key"
                    class="hidden lg:inline-block rtl:rotate-180"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </UButton>
              </div>
            </div>

            <div class="flex flex-col gap-8 lg:gap-9">
              <UInput
                v-model="form.fullName"
                :label="$t('contact.fields.fullName.label')"
                :placeholder="$t('contact.fields.fullName.placeholder')"
                :error="errors.fullName"
                autocomplete="name"
                required
              />

              <UInput
                v-model="form.email"
                type="email"
                :label="$t('contact.fields.email.label')"
                :placeholder="$t('contact.fields.email.placeholder')"
                :error="errors.email"
                autocomplete="email"
              />

              <UInput
                v-model="form.company"
                :label="$t('contact.fields.company.label')"
                :placeholder="$t('contact.fields.company.placeholder')"
                autocomplete="organization"
              />

              <UInput
                v-model="form.phone"
                type="tel"
                :label="$t('contact.fields.phone.label')"
                :placeholder="$t('contact.fields.phone.placeholder')"
                :error="errors.phone"
                autocomplete="tel"
                required
              />
            </div>

            <div class="flex flex-col gap-7">
              <div class="flex flex-col gap-3.5 lg:gap-4">
                <span class="font-display text-[13px] font-medium uppercase tracking-[0.0769em] tracking-label text-white/70 lg:text-sm lg:tracking-[0.0714em]">
                  {{ $t('contact.selectMarket') }}
                </span>

                <div class="flex flex-wrap gap-2 lg:gap-2.5">
                  <UChip
                    v-for="market in CONTACT_MARKETS"
                    :key="market.key"
                    :label="$t(market.labelKey)"
                    :selected="selectedMarkets.includes(market.key)"
                    @toggle="toggleMarket(market.key)"
                  />
                </div>
              </div>

              <UInput
                v-model="form.message"
                type="textarea"
                :rows="4"
                :label="$t('contact.fields.message.label')"
                :placeholder="$t('contact.fields.message.placeholder')"
                :error="errors.message"
                required
              />
            </div>
          </div>

          <p v-if="submitError" class="text-sm text-primary">
            {{ submitError }}
          </p>

          <div class="flex w-full flex-col items-center gap-4 lg:w-auto">
            <UButton
              type="submit"
              variant="pill-primary"
              size="lg"
              :loading="isSubmitting"
              class="w-full lg:w-auto lg:min-w-[180px]"
            >
              {{ isSubmitting ? $t('contact.submitting') : $t('contact.submit') }}
            </UButton>

            <p class="text-center text-[13px] leading-[23px] text-muted lg:leading-7">
              {{ $t('contact.privacyNote') }}
            </p>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>
