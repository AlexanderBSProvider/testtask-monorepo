<?php

namespace Modules\Courses\Models;

use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
    protected $table = 'courses';

    protected $fillable = [
        'title',
        'description',
        'price',
        'status',
        'category_id',
    ];
}