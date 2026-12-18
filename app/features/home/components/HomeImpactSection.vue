<template>
  <section class="w-full bg-[radial-gradient(ellipse_100%_100%_at_50%_0%,#1D1E22_0%,#1D1E22_60%,#964218_100%)] px-5 py-[72px] lg:px-16 lg:py-32">
    <div class="mx-auto flex max-w-[1440px] flex-col items-center gap-4 text-center">
      <p class="font-display text-[32px] font-light leading-[1.22] text-ink">
        {{ $t('impact.lead') }}
      </p>

      <i18n-t
        keypath="impact.headlineTemplate"
        tag="h2"
        class="font-display text-[42px] font-light leading-[1.12] text-ink sm:text-6xl lg:text-[76px] lg:leading-[1.08]"
      >
        <template #action>
          <span class="text-primary">{{ $t('impact.action') }}</span>
        </template>
      </i18n-t>
    </div>
  </section>
</template>
