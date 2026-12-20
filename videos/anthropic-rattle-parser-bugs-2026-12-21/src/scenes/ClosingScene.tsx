import type {FC} from 'react';
import {Layout} from '../../../../src/shared/components/Layout';
import {COLORS} from '../constants';

/** Closing scene scaffold. Replace with the approved beat's visual. */
export const ClosingScene: FC = () => {
  return (
    <Layout beatIndex={6}>
      <div style={{color: COLORS.ink, fontSize: 44, fontWeight: 700}}>
        Closing scene scaffold
      </div>
    </Layout>
  );
};
