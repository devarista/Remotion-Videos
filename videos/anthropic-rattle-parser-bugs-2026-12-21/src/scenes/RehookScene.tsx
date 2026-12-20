import type {FC} from 'react';
import {Layout} from '../../../../src/shared/components/Layout';
import {COLORS} from '../constants';

/** Rehook scene scaffold. Replace with the approved beat's visual. */
export const RehookScene: FC = () => {
  return (
    <Layout beatIndex={3}>
      <div style={{color: COLORS.ink, fontSize: 44, fontWeight: 700}}>
        Rehook scene scaffold
      </div>
    </Layout>
  );
};
