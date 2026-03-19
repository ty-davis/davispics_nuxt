/// <reference types="grecaptcha" />

export function useSubmitForm() {
  const config = useRuntimeConfig()

  const submitForm = async (action: string, formData: any): Promise<any> => {
    return new Promise((resolve, reject) => {
      grecaptcha.ready(() => {
        grecaptcha.execute(config.public.recaptchaSiteKey, { action }).then(async (token: string) => {
          formData.captcha = token;

          try {
            const response = await fetch(`${config.public.apiUrl}/${action}`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(formData)
            })

            if (response.ok) {
              const result = await response.json();
              resolve(result);
            } else {
              const errorData = await response.json();
              reject(new Error(`Failed to send: ${errorData}`));
            }
          } catch (error) {
            console.error('Submission error:', error);
            reject(error);
          }
        });
      });
    })
  }

  return { submitForm }
}
