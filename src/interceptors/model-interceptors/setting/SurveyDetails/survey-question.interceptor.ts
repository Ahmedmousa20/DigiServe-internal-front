import { ModelInterceptorContract } from 'cast-response';
import { SurveyQuestion } from '@/models/features/setting/SurveyDetails/survey-question';

export class SurveyQuestionInterceptor implements ModelInterceptorContract<SurveyQuestion> {
  receive(model: SurveyQuestion): SurveyQuestion {
    return model;
  }
  send(model: Partial<SurveyQuestion>): Partial<SurveyQuestion> {
    delete (model as any)['languageService'];
    return model;
  }
}
