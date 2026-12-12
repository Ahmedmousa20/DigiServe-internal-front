import { CapabilitiesHeadquarter } from '@/models/features/linked-accounts/capabilities-headquarter';
import { LiveEvent } from '@/models/features/live-events/live-events';
import { HttpInterceptorFn } from '@angular/common/http';
import { ModelInterceptorContract } from 'cast-response';

export class capabilitiesHeadquarterInterceptor
  implements ModelInterceptorContract<CapabilitiesHeadquarter>
{
  receive(model: CapabilitiesHeadquarter): CapabilitiesHeadquarter {
    return model;
  }

  send(model: Partial<CapabilitiesHeadquarter>): Partial<CapabilitiesHeadquarter> {
    delete model.$$__service_name__$$;
    return model;
  }
}
