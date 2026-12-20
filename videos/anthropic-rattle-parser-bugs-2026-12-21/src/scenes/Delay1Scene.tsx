import type {FC} from 'react';
import {Layout} from '../../../../src/shared/components/Layout';
import {COLORS} from '../constants';

/** Delay 1 scene scaffold. Replace with the approved beat's visual. */
export const Delay1Scene: FC = () => {
  return (
    <Layout beatIndex={1}>
      <div style={{color: COLORS.ink, fontSize: 44, fontWeight: 700}}>
        Delay 1 scene scaffold
      </div>
    </Layout>
  );
};
