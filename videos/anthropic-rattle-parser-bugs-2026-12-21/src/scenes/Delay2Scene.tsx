import type {FC} from 'react';
import {Layout} from '../../../../src/shared/components/Layout';
import {COLORS} from '../constants';

/** Delay 2 scene scaffold. Replace with the approved beat's visual. */
export const Delay2Scene: FC = () => {
  return (
    <Layout beatIndex={2}>
      <div style={{color: COLORS.ink, fontSize: 44, fontWeight: 700}}>
        Delay 2 scene scaffold
      </div>
    </Layout>
  );
};
