'use client';

import { useEffect, useState } from 'react';
import { useParams, notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, FileText } from 'lucide-react';
import Link from 'next/link';
import { getSOPById, type StoredSOP } from '@/lib/storage';
import { SOPViewer } from '@/components/sop/SOPViewer';

export default function SOPDetailPage() {
  const params = useParams();
  const [sop, setSop] = useState<StoredSOP | null | undefined>(undefined);

  useEffect(() => {
    const found = getSOPById(params.id as string);
    setSop(found);
  }, [params.id]);

  if (sop === undefined) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="w-8 h-8 border-2 border-orange-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!sop) {
    return (
      <div className="text-center py-20">
        <div className="w-16 h-16 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center mx-auto mb-4">
          <FileText className="w-8 h-8 text-orange-400" />
        </div>
        <h2 className="text-stone-800 font-bold text-xl mb-2">SOP Not Found</h2>
        <p className="text-stone-500 mb-6 text-sm">This SOP may have been deleted or the ID is invalid.</p>
        <Link href="/sops" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-colors text-sm">
          Back to SOPs
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <Link href="/sops" className="inline-flex items-center gap-2 text-stone-500 hover:text-orange-600 text-sm font-medium transition-colors mb-4">
          <ArrowLeft className="w-4 h-4" />
          Back to My SOPs
        </Link>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <SOPViewer sop={sop.content} sopId={sop.id} />
      </motion.div>
    </div>
  );
}
