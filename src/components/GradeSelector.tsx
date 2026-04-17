import React from 'react';
import { Link } from 'react-router-dom';
import { GRADES } from '../constants';
import { Level } from '../types';
import { Card, CardContent } from '../../components/ui/card';

interface GradeSelectorProps {
  level: Level;
}

export default function GradeSelector({ level }: GradeSelectorProps) {
  const grades = GRADES[level];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" dir="rtl">
      {grades.map((grade) => (
        <Link key={grade.value} to={`/grade/${grade.value}`}>
          <Card className="hover:border-emerald-500 transition-colors">
            <CardContent className="p-4 text-center">
              <span className="font-bold">{grade.label}</span>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
