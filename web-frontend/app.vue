<script setup>
useHead({
  link: [{ rel: 'manifest', href: '/manifest.json' }],
  meta: [{ name: 'theme-color', content: '#5190ef' }],
})
</script>

<template>
  <NuxtLoadingIndicator />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <pwa-install
    manifest-url="/manifest.json"
    name="Baserow"
    description="Create and manage databases, forms, dashboards, automations, and internal tools."
    icon="/img/logo.svg"
    use-local-storage
  />
</template>
