import React from 'react';
import { Link } from 'react-router-dom';
import { Download, Eye, FileText } from 'lucide-react';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Resource } from '../types';
import { RESOURCE_TYPES } from '../constants';

interface ResourceCardProps {
  resource: Resource;
}

export default function ResourceCard({ resource }: ResourceCardProps) {
  const typeLabel = RESOURCE_TYPES.find(t => t.value === resource.type)?.label || resource.type;

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <CardContent className="p-0">
        <div className="flex flex-col sm:flex-row" dir="rtl">
          <div className="flex flex-1 flex-col p-6">
            <div className="mb-2 flex items-center gap-2">
              <Badge variant="outline" className="text-emerald-600 border-emerald-200 bg-emerald-50">
                {resource.subject}
              </Badge>
              <Badge variant="secondary">{typeLabel}</Badge>
              <Badge variant="outline">الفصل {resource.trimester}</Badge>
            </div>
            <Link to={`/resource/${resource.id}`} className="hover:text-emerald-600">
              <h3 className="mb-2 text-xl font-bold">{resource.title}</h3>
            </Link>
            <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
              {resource.description || 'لا يوجد وصف متاح لهذا المورد.'}
            </p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Download className="h-3 w-3" /> {resource.downloads} تحميل</span>
              <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {resource.views} مشاهدة</span>
              <span>{new Date(resource.createdAt).toLocaleDateString('ar-DZ')}</span>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-2 border-r bg-slate-50 p-4 dark:bg-slate-900 sm:w-48">
            <Button className="w-full bg-emerald-600 hover:bg-emerald-700" asChild>
              <a href={resource.fileUrl} target="_blank" rel="noopener noreferrer">
                <Download className="ml-2 h-4 w-4" />
                تحميل PDF
              </a>
            </Button>
            <Button variant="outline" className="w-full" asChild>
              <Link to={`/resource/${resource.id}`}>
                <Eye className="ml-2 h-4 w-4" />
                معاينة
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
