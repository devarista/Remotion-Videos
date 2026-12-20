import type {FC} from 'react';
import {Layout} from '../../../../src/shared/components/Layout';
import {COLORS} from '../constants';

/** Answer scene scaffold. Replace with the approved beat's visual. */
export const AnswerScene: FC = () => {
  return (
    <Layout beatIndex={4}>
      <div style={{color: COLORS.ink, fontSize: 44, fontWeight: 700}}>
        Answer scene scaffold
      </div>
    </Layout>
  );
};
