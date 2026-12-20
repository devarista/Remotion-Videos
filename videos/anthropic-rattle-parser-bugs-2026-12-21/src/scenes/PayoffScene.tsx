import type {FC} from 'react';
import {Layout} from '../../../../src/shared/components/Layout';
import {COLORS} from '../constants';

/** Payoff scene scaffold. Replace with the approved beat's visual. */
export const PayoffScene: FC = () => {
  return (
    <Layout beatIndex={5}>
      <div style={{color: COLORS.ink, fontSize: 44, fontWeight: 700}}>
        Payoff scene scaffold
      </div>
    </Layout>
  );
};
