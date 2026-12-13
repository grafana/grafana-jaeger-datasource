import { MutableDataFrame } from '@grafana/data';

import { createTraceFrame, transformToJaeger } from './responseTransform';
import { testResponse, testResponseDataFrameFields } from './testResponse';
import { type Span } from './types';

describe('createTraceFrame', () => {
  it('creates data frame from jaeger response', () => {
    const dataFrame = createTraceFrame(testResponse);
    expect(dataFrame.fields).toMatchObject(testResponseDataFrameFields);
  });

  it('transforms to jaeger format from data frame', () => {
    const dataFrame = createTraceFrame(testResponse);
    const response = transformToJaeger(new MutableDataFrame(dataFrame));
    expect(response).toMatchObject({ data: [testResponse] });
  });

  it('accepts a span without logs', () => {
    const { logs, ...span } = testResponse.spans[0];
    const dataFrame = createTraceFrame({ ...testResponse, spans: [span as Span] });
    expect(dataFrame.fields.find((f) => f.name === 'logs')?.values[0]).toEqual([]);
  });
});
