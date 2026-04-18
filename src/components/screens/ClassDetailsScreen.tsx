import React from 'react';
import { ArrowLeft, Download, MessageCircle, ChevronRight, Clock, Users } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface ClassDetailsScreenProps {
  onNavigate: (screen: string) => void;
  classData?: any;
}

export function ClassDetailsScreen({ onNavigate, classData }: ClassDetailsScreenProps) {
  // Mock data - in real app, this would come from props or API
  const batchDetails = {
    batchDate: 'March 09, 2026',
    level: 'Oct25 L3 (GITA PATHIK)',
    groupName: '3833 1 L3Oct25 H 5PMGita',
    language: 'Hindi',
    time: '5:00 PM 05:40 PM',
    trainers: [
      'Sunitha Darak',
      'Sudhakar Mishra',
      'Dr. Sheetal Chhaya',
      'Manisha Shrivastava',
      'Dr. Sheetal Chhaya'
    ],
    techAssistants: [
      'Sudha Nayak',
      'nilesh bajoria',
      'Manav Divesh Mehta'
    ],
    groupCoordinators: [
      'Potnuru geetadevi',
      'Arun Marodia',
      'Suman lata',
      'RAKESH SINGH SIKARWAR',
      'Ami Desai',
      'Manju Beriwala',
      'Manju Beriwala',
      'Geeta K Thakkar',
      'vaijanti gaur',
      'Pushpa Mohan',
      'vaijanti gaur',
      'Pushpa Mohan',
      'Kiranmaivasu'
    ],
    batchCoordinators: [
      'Arvind Sapra',
      'RITU SHUKLA',
      'Chaitanya Choudhari'
    ],
    whatsappGroupLink: '#',
    classLink: '#'
  };

  const ContactRow = ({ label, names, showWhatsApp = false }: { label: string; names: string[]; showWhatsApp?: boolean }) => (
    <div className="border-b border-gray-200 py-4 last:border-0">
      <div className="flex items-start justify-between">
        <div className="flex-1 pr-3">
          <div className="text-sm font-semibold text-gray-900 mb-2">{label}</div>
          <div className="text-sm text-gray-700">
            {names.join(', ')}
          </div>
        </div>
        {showWhatsApp && (
          <button className="p-2 rounded-full hover:bg-green-50 transition-colors flex-shrink-0">
            <MessageCircle className="w-5 h-5 text-[#25D366]" fill="#25D366" />
          </button>
        )}
      </div>
    </div>
  );

  const InfoRow = ({ label, value, hasArrow = false, onClick }: { label: string; value: string; hasArrow?: boolean; onClick?: () => void }) => (
    <div 
      className={`border-b border-gray-200 py-4 last:border-0 ${onClick ? 'cursor-pointer hover:bg-gray-50' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="text-sm font-semibold text-gray-900 mb-1">{label}</div>
          <div className="text-sm text-gray-700">{value}</div>
        </div>
        {hasArrow && <ChevronRight className="w-5 h-5 text-gray-400" />}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#F57C00] to-[#B71C1C] text-white px-4 py-4 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onNavigate('classes')}
            className="p-2 -ml-2 rounded-full hover:bg-white/10 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-lg font-semibold">Class Details</h1>
            <p className="text-xs text-white/90">Batch Information</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        {/* Action Buttons */}
        <div className="space-y-3">
          <Button 
            className="w-full h-12 text-sm font-semibold"
            style={{ backgroundColor: '#5D4037', color: 'white' }}
            onClick={() => {/* Handle certificate download */}}
          >
            <Download className="w-4 h-4 mr-2" />
            Go to Download Certificate
          </Button>

          <div className="grid grid-cols-2 gap-3">
            <Button 
              className="h-12 text-sm font-semibold"
              style={{ backgroundColor: '#25D366', color: 'white' }}
              onClick={() => window.open(batchDetails.whatsappGroupLink, '_blank')}
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              My WhatsApp Group
            </Button>
            <Button 
              className="h-12 text-sm font-semibold"
              style={{ backgroundColor: '#B71C1C', color: 'white' }}
              onClick={() => onNavigate('class-audio-room')}
            >
              <Clock className="w-4 h-4 mr-2" />
              My Class ({batchDetails.time})
            </Button>
          </div>
        </div>

        {/* Batch Details Card */}
        <Card>
          <CardContent className="p-0">
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
              <h2 className="font-semibold text-gray-900">
                Batch Details ({batchDetails.batchDate})
              </h2>
            </div>

            <div className="px-4">
              <InfoRow label="Level" value={batchDetails.level} />
              <InfoRow label="Group Name" value={batchDetails.groupName} />
              <InfoRow 
                label="Language" 
                value={batchDetails.language} 
                hasArrow 
                onClick={() => {/* Handle language selection */}}
              />
              <InfoRow 
                label="Time" 
                value={batchDetails.time} 
                hasArrow 
                onClick={() => {/* Handle time details */}}
              />
            </div>
          </CardContent>
        </Card>

        {/* Contact Details Card */}
        <Card>
          <CardContent className="p-0">
            <div className="px-4">
              <ContactRow 
                label="Trainer" 
                names={batchDetails.trainers}
                showWhatsApp
              />
              <ContactRow 
                label="Tech. Assistant" 
                names={batchDetails.techAssistants}
                showWhatsApp
              />
              <ContactRow 
                label="Group Coordinator" 
                names={batchDetails.groupCoordinators}
                showWhatsApp
              />
              <ContactRow 
                label="Batch Coordinator" 
                names={batchDetails.batchCoordinators}
                showWhatsApp
              />
            </div>
          </CardContent>
        </Card>

        {/* Quick Info Cards */}
        <div className="grid grid-cols-2 gap-3">
          <Card>
            <CardContent className="p-4 text-center">
              <Users className="w-6 h-6 text-[#F57C00] mx-auto mb-2" />
              <div className="text-xs text-gray-600 mb-1">Batch Size</div>
              <div className="text-lg font-bold text-gray-900">45 Students</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Clock className="w-6 h-6 text-[#B71C1C] mx-auto mb-2" />
              <div className="text-xs text-gray-600 mb-1">Duration</div>
              <div className="text-lg font-bold text-gray-900">40 Minutes</div>
            </CardContent>
          </Card>
        </div>

        {/* Resources Section */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Class Resources</h3>
            <div className="space-y-2">
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => onNavigate('shloka-reader')}
              >
                <Download className="w-4 h-4 mr-2" />
                Download Study Materials
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => onNavigate('class-chat')}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                View Class Discussions
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}