import FormService from '@/features/forms/services/form.service';
import { container } from 'tsyringe';

export default function updateStorage() {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor,
  ): PropertyDescriptor {
    const originalMethod = descriptor.value;

    descriptor.value = function (this: any, ...args: any[]) {
      const result = originalMethod.apply(this, args);

      const formService = container.resolve(FormService);

      if (result instanceof Promise) {
        return result.then((resolvedResult) => {
          // your after-call logic here
          console.log('Storage updated (async)');
          formService.updateStorage();
          return resolvedResult;
        });
      }

      // your after-call logic here
      console.log('Storage updated');
      formService.updateStorage();
      return result;
    };

    return descriptor;
  };
}
